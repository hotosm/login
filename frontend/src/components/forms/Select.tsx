import WaSelect from '@awesome.me/webawesome/dist/react/select/index.js';

export interface SelectProps
  extends Omit<React.ComponentProps<typeof WaSelect>, 'onInput'> {
  /** Called with the selected value whenever it changes. See Input for why. */
  onValueChange?: (value: string) => void;
}

// Single-value select; put Option elements inside.
function Select({ onValueChange, ...props }: SelectProps) {
  return (
    <WaSelect
      {...props}
      onInput={(e) => {
        const { value } = e.currentTarget;
        onValueChange?.(
          Array.isArray(value) ? (value[0] ?? '') : (value ?? ''),
        );
      }}
    />
  );
}

export default Select;
