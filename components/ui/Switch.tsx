import { Switch, SwitchProps } from '@headlessui/react'
import { cn } from '../../utils/cn'

interface UISwitchProps extends SwitchProps {
  spanClassName?: string
}

const UISwitch = ({ className, spanClassName, ...rest }: UISwitchProps) => {
  return (
    <Switch
      className={cn(
        'group relative flex h-5 w-10 cursor-pointer rounded-full bg-primary-300 p-1 transition-colors duration-200 ease-in-out focus:outline-none data-[focus]:outline-1 data-[focus]:outline-white data-[checked]:bg-primary-800',
        className
      )}
      {...rest}
    >
      <span
        aria-hidden='true'
        className={cn(
          'pointer-events-none inline-block size-3 translate-x-0 rounded-full bg-white ring-0 shadow-lg transition duration-200 ease-in-out group-data-[checked]:translate-x-5',
          spanClassName
        )}
      />
    </Switch>
  )
}

export default UISwitch
