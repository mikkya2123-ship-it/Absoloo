import type { JSX } from 'react'
import darkLogo from '@/assets/app-logo-dark.png'
import lightLogo from '@/assets/app-logo-light.png'
import { cn } from '@/lib/utils'

interface AppLogoProps {
  className?: string
}

export function AppMascot({ className }: AppLogoProps): JSX.Element {
  return <AppLogo className={cn('shrink-0 object-contain', className)} />
}

/**
 * The mark ships in variants for dark and light themes. The `.dark` class decides
 * which one is visible, so `system` follows the app theme too.
 */
export function AppLogo({ className }: AppLogoProps): JSX.Element {
  return (
    <>
      <img
        src={lightLogo}
        alt=""
        draggable={false}
        className={cn('select-none dark:hidden', className)}
      />
      <img
        src={darkLogo}
        alt=""
        draggable={false}
        className={cn('hidden select-none dark:block', className)}
      />
    </>
  )
}
