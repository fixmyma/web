import type { SVGProps } from 'react'

const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  external: 'M6 18 18 6M6 6h12v12',
  up: 'M12 20V4m-6 6 6-6 6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  stop: 'M5 17V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11H5Zm0-7h14M8 14h.01M16 14h.01M7 17v4m10-4v4',
  street: 'M6 3 3 21M18 3l3 18M12 3v3m0 4v4m0 4v3',
  waste: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  other: 'M4 4h6v6H4V4ZM14 4h6v6h-6V4ZM4 14h6v6H4v-6Zm13 0v6m-3-3h6',
  check: 'm5 12 4 4L19 6',
  copy: 'M9 9h12v12H9V9ZM15 5V3H3v12h2',
  eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  shield: 'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v6m0-10h.01',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = '', ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg className={`icon ${className}`} width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false" {...props}>
      <path d={paths[name]} />
    </svg>
  )
}

export function BrandMark() {
  return (
    <svg className="brand-mark" width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true" focusable="false">
      <rect width="38" height="38" rx="10" fill="currentColor" />
      <path d="M9 9h8v8H9zm12 0h8v8h-8zM9 21h8v8H9z" fill="white" />
      <path d="m21 25 3 3 6-7" stroke="#dceacb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
