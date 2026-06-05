import React from 'react'
import { Dialog, DialogPanel, Transition } from '@headlessui/react'
import QrCodeURL from '../../../components/Admin/QrcodeURL'

interface QRModalProps {
  isOpen: boolean
  closeModal: () => void
  qrCodeId: string
  qrCodeSrNo: string | number
  qrCodeBoardURL: string
}

const QRModal: React.FC<QRModalProps> = ({
  isOpen,
  closeModal,
  qrCodeId,
  qrCodeSrNo,
  qrCodeBoardURL
}) => {
  return (
    <Transition appear show={isOpen}>
      <Dialog
        as='div'
        className='relative z-10 focus:outline-none'
        onClose={closeModal}
      >
        <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
          <div className='flex min-h-full items-center justify-center p-4 backdrop-blur-xl'>
            <Transition.Child
              enter='ease-out duration-300'
              enterFrom='opacity-0 scale-95'
              enterTo='opacity-100 scale-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100 scale-100'
              leaveTo='opacity-0 scale-95'
            >
              <DialogPanel className='w-full max-w-md rounded-xl bg-primary-800 p-6'>
                <QrCodeURL
                  closeQR={closeModal}
                  qrCodeId={qrCodeId}
                  qrCodeSrNo={qrCodeSrNo}
                  qrCodeBoardURL={qrCodeBoardURL}
                />
              </DialogPanel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default QRModal
