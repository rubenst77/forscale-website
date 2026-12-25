import type { ReactNode, SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="1.25em"
      height="1.25em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

type Props = SVGProps<SVGSVGElement>;

export const MailIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="2.75" y="4.25" width="14.5" height="11.5" rx="1.5" />
    <path d="m3.5 5.5 6.5 5 6.5-5" />
  </Icon>
);

export const PhoneIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M6.2 3.2 8 6.6 6.5 8.1c.9 2.3 2.9 4.3 5.3 5.3l1.6-1.5 3.4 1.8-.6 2.4c-.2.7-.8 1.1-1.5 1.1C8.6 16.9 3 11.3 2.8 5.3c0-.7.4-1.3 1.1-1.5Z" />
  </Icon>
);

export const ChatIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M3.5 16.5 4.6 13A6.7 6.7 0 1 1 7 15.4Z" />
    <path d="M7.5 8.5h5M7.5 11h3" />
  </Icon>
);

export const NetworkIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="10" cy="4.5" r="2" />
    <circle cx="4.5" cy="15" r="2" />
    <circle cx="15.5" cy="15" r="2" />
    <path d="M9 6.3 5.5 13.2M11 6.3l3.5 6.9M6.5 15h7" />
  </Icon>
);

export const DocIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 2.75h6.5L15.5 6.8v10.45H5Z" />
    <path d="M11.25 3v4h4M7.5 10.5h5.5M7.5 13.5h5.5" />
  </Icon>
);

export const AppIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="2.75" y="3.75" width="14.5" height="12.5" rx="1.5" />
    <path d="M2.75 7.5h14.5M5.5 5.6h.1M7.75 5.6h.1M6 11h8M6 13.5h5" />
  </Icon>
);

export const CheckIcon = (p: Props) => (
  <Icon {...p}>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </Icon>
);

export const SearchIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="8.75" cy="8.75" r="5.25" />
    <path d="m12.75 12.75 4 4" />
  </Icon>
);

export const HomeIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M3.25 9 10 3.5 16.75 9v7.5h-4.5v-4.75h-4.5v4.75h-4.5Z" />
  </Icon>
);

export const FolderIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M2.75 5h5l1.5 2h8v8.75H2.75Z" />
  </Icon>
);

export const TargetIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="10" cy="10" r="7" />
    <circle cx="10" cy="10" r="3" />
  </Icon>
);

export const PeopleIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="7.5" cy="7" r="2.75" />
    <path d="M2.75 16c.5-2.8 2.4-4.25 4.75-4.25S11.75 13.2 12.25 16" />
    <path d="M13 4.5a2.6 2.6 0 0 1 0 5M14.25 11.9c1.6.5 2.7 1.9 3 4.1" />
  </Icon>
);

export const DownloadIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M10 3.5v9M6 9l4 4 4-4M4 16.5h12" />
  </Icon>
);

export const ArrowRightIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M3.5 10h13M11.5 5l5 5-5 5" />
  </Icon>
);

export const ArrowDownIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M10 3.5v13M5 11.5l5 5 5-5" />
  </Icon>
);
