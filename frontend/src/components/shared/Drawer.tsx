import WaDrawer from '@awesome.me/webawesome/dist/react/drawer/index.js';

// `open` and `placement` are valid Lit properties on WaDrawer but are not
// surfaced in the @lit/react wrapper types, so we add them here (as in Dialog).
export interface DrawerProps extends React.ComponentProps<typeof WaDrawer> {
  children?: React.ReactNode;
  open?: boolean;
  label?: string;
  placement?: 'top' | 'end' | 'bottom' | 'start';
}

// Slides in from the end (right) by default.
function Drawer({ children, placement = 'end', ...props }: DrawerProps) {
  return (
    // biome-ignore lint/suspicious/noExplicitAny: open and other Lit properties are valid at runtime
    <WaDrawer placement={placement} {...(props as any)}>
      {children}
    </WaDrawer>
  );
}

export default Drawer;
