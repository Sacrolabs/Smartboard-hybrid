import React, { useEffect, useState } from 'react'
import {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild
} from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { useNavigate, useParams } from '@/lib/router'
import toast from 'react-hot-toast'
import { ConfigureTabs } from './ConfigureTabs'
import { IBoard } from '../../../types/boards'
import {
  activateBoard,
  getBoard,
  mapUser
} from '../../../services/board.service'
import { ListSkeleton } from '../../../components/common/ListSkeleton'
import UIInputWrapper from '../../../components/ui/InputWrapper'
import UILabel from '../../../components/ui/Label'
import UIInput from '../../../components/ui/Input'
import UIButton from '../../../components/ui/Button'
import { useCurrentPath } from '../../../hooks/useCurrentPath'
import { getConfigurations } from '../../../services/configurations.service'
import { ILead } from '../../../types/leads'
import { getActiveTabId } from '../../../utils/tabs'

const EditBoard: React.FC = () => {
  const { boardId, activeTabId } = useParams()

  const selectedTab = ConfigureTabs.findIndex(
    (obj) => obj.tabId === activeTabId
  )

  const navigate = useNavigate()

  const [board, setBoard] = useState<IBoard | null>(null)
  const [loading, setLoading] = useState(false)
  const [activationCode, setActivationCode] = useState('')

  const [isOpen, setIsOpen] = useState(false)

  const open = () => {
    setIsOpen(true)
  }

  const close = () => {
    if (board?.active) {
      setIsOpen(false)
    }
  }

  const [leadConfigurations, setLeadConfigurations] = useState<ILead>({
    id: '',
    can_create_form: false,
    form: false,
    title: 'Let us know how to contact you',
    name: false,
    name_label: 'Your Name',
    email: false,
    email_label: 'Your E-mail',
    phone: false,
    phone_label: 'Your Phone Number',
    redirect_url: '',
    has_consent: true
  })

  const fetchBoard = async () => {
    setLoading(true)
    const { status, data } = await getBoard(boardId || '')

    if (status === 200 && data?.message) {
      toast.success(data?.message)
    } else if (status === 200 && data.length > 0) {
      if (!data[0]?.mapped) {
        const { status: mapResponseStatus, data: mapResponseData } =
          await mapUser(boardId)
        if (mapResponseStatus === 200 && mapResponseData[0]?.mapped) {
          open()
        } else {
          toast.error('Something went wrong')
        }
      } else if (!data[0]?.active) {
        open()
      } else {
        setBoard(data[0])
        const toastId = toast.loading('Fetching board details...')
        const { status: confStatus, data: confData } = await getConfigurations(
          boardId || ''
        )
        toast.dismiss(toastId)
        if (confStatus === 200) {
          setLeadConfigurations({
            id: confData.id,
            board_id: confData.board_id,
            form:
              confData.name ||
              confData.email ||
              confData.phone ||
              confData.form,
            can_create_form: confData.can_create_form,
            title: confData.title ? confData.title : leadConfigurations.title,
            name: confData.name,
            email: confData.email,
            phone: confData.phone,
            email_label: confData.email
              ? confData.email_label
              : leadConfigurations.email_label,
            name_label: confData.name
              ? confData.name_label
              : leadConfigurations.name_label,
            phone_label: confData.phone
              ? confData.phone_label
              : leadConfigurations.phone_label,
            redirect_url: confData.redirect_url
              ? confData.redirect_url
              : leadConfigurations.redirect_url,
            has_consent: confData.has_consent
              ? confData.has_consent
              : leadConfigurations.has_consent
          })
        }
      }
    } else {
      toast.error('Something went wrong')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchBoard()
  }, [])

  const redirectTo = useCurrentPath()

  const handleActivate = async () => {
    if (boardId && boardId.length > 0) {
      const toastId = toast.loading('Activating...')
      const { status, data } = await activateBoard(activationCode, boardId)
      toast.dismiss(toastId)
      switch (status) {
        case 401:
          navigate('/signin')
          localStorage.clear()
          toast.error('Session expired.')
          break
        case 403:
          navigate(redirectTo ? `/signin?redirectTo=${redirectTo}` : '/signin')
          localStorage.clear()
          toast.error('Credentials mismatched.')
          break
        case 200:
          if (data?.message) {
            toast.error(data?.message)
            setTimeout(() => {
              alert('Please contact at blazecode.io@gmail.com')
            }, 800)
            open()
          } else if (data[0]?.active) {
            toast.success('Successfully activated')
            fetchBoard()
            setIsOpen(false)
          }
          break
        default:
          toast.error('Unable to activate.')
          open()
          break
      }
    }
  }

  if (loading) {
    return <ListSkeleton />
  }

  const renderTabs = () => (
    <TabList className='flex md:flex-grow gap-3 p-2 bg-primary-900 rounded-t-lg overflow-x-auto md:overflow-visible scrollbar-hide'>
      {ConfigureTabs.map(({ tabId, name }) => (
        <Tab
          key={tabId}
          className={({ selected }) =>
            ` md:flex-1 md:basis-0 px-4 py-2 text-[18px] md:max-w-40 font-semibold transition-colors ease-in-out duration-300 rounded-lg focus:outline-none ${
              selected
                ? 'bg-white text-primary-900 border-4 border-primary-500'
                : 'text-white hover:bg-white hover:text-primary-900'
            }`
          }
        >
          {name}
        </Tab>
      ))}
    </TabList>
  )

  const renderPanels = () => (
    <TabPanels className='w-full bg-primary-100 px-4 py-8 rounded-b-lg'>
      {ConfigureTabs.map(({ tabId, component }) => (
        <TabPanel key={tabId}>
          <div className='transition-all ease-in-out duration-300'>
            {component({ leadConfigurations, setLeadConfigurations })}
          </div>
        </TabPanel>
      ))}
    </TabPanels>
  )

  return (
    <section className='relative min-h-[calc(100vh-200px)] bg-white px-4 my-5 md:my-12 container mx-auto'>
      <h3 className='text-2xl font-bold text-center mb-5'>Configure Board</h3>

      {/* Mobile View: Dropdown for tabs */}
      <div className='block md:hidden mb-4'>
        <div className='relative'>
          <select
            value={getActiveTabId(selectedTab)}
            onChange={(e) =>
              navigate(`/edit-board/${boardId}/${e.target.value}`)
            }
            className='w-full p-3 text-[18px] bg-primary-900 text-white font-semibold rounded-lg appearance-none focus:outline-none'
          >
            {ConfigureTabs.map(({ tabId, name }) => (
              <option key={tabId} value={tabId}>
                {name}
              </option>
            ))}
          </select>
          <ChevronDownIcon className='absolute right-3 top-3 h-5 w-5 text-white pointer-events-none' />
        </div>
      </div>

      {/* Desktop and Tablet View: Tabbed interface */}
      <div className='hidden md:block max-w-full'>
        <TabGroup
          selectedIndex={selectedTab}
          onChange={(index) =>
            navigate(`/edit-board/${boardId}/${getActiveTabId(index)}`)
          }
        >
          {renderTabs()}
          {renderPanels()}
        </TabGroup>
      </div>

      {/* Mobile View: Render selected tab's content */}
      <div className='md:hidden'>
        <div className='w-full md:bg-primary-100 rounded-b-lg'>
          {ConfigureTabs[selectedTab].component({
            leadConfigurations,
            setLeadConfigurations
          })}
        </div>
      </div>

      {/* Dialog */}
      <Transition appear show={isOpen}>
        <Dialog
          as='div'
          className='relative z-10 focus:outline-none'
          onClose={() => close()}
        >
          <div className='fixed inset-0 z-10 w-screen overflow-y-auto backdrop-blur-xl'>
            <div className='flex min-h-full items-center justify-center p-4'>
              <TransitionChild
                enter='ease-out duration-300'
                enterFrom='opacity-0 transform-[scale(95%)]'
                enterTo='opacity-100 transform-[scale(100%)]'
                leave='ease-in duration-200'
                leaveFrom='opacity-100 transform-[scale(100%)]'
                leaveTo='opacity-0 transform-[scale(95%)]'
              >
                <DialogPanel className='w-full max-w-md rounded-xl bg-primary-800 p-6'>
                  <UIInputWrapper className='px-0'>
                    <UILabel className='text-white' htmlFor='activation_code'>
                      Enter your activation code
                    </UILabel>
                    <UIInput
                      id='activation_code'
                      type='activation_code'
                      placeholder='Activation code'
                      className='bg-primary-200'
                      required
                      value={activationCode}
                      onChange={(e) =>
                        setActivationCode(
                          e.target.value.trim().replace('\t', '')
                        )
                      }
                    />
                  </UIInputWrapper>
                  <div className='mt-4'>
                    <UIButton
                      className='bg-primary-200 text-primary-800'
                      onClick={handleActivate}
                    >
                      Submit
                    </UIButton>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </section>
  )
}

export default EditBoard
