import Select from 'react-select';
import type { StylesConfig, FilterOptionOption } from 'react-select';
import type { CurrencyOption } from '../Types';

type Props = {
  value: string;
  onChange: (_value: string) => void;
  options: CurrencyOption[];
  customStyles: StylesConfig<CurrencyOption, false>;
  filterOption: (_candidate: FilterOptionOption<any>, _input: string) => boolean;
};

export const CurrencySelect = ({ value, onChange, options, customStyles, filterOption }: Props) => {
  return (
    <Select<CurrencyOption>
      styles={customStyles}
      options={options}
      filterOption={filterOption}
      value={options.find((o) => o.value === value)}
      onChange={(selected) => {
        if (selected) onChange(selected.value);
      }}
    />
  );
};
