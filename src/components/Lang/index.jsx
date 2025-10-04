import React, { useContext } from "react";
import ReactCountryFlag from "react-country-flag";
import { Button, Dropdown, Tooltip, Select } from "antd";
import { Store } from "../../store";
import translate from "../../store/dicts";

const Lang = () => {
  // sử dụng Store
  const store = useContext(Store);
  console.log(store);
  const langItems = [
    {
      value: "EN",
      label: (
        <div className="flex gap-[8px] items-center">
          <ReactCountryFlag countryCode="US" />
          <span>US. English</span>
        </div>
      ),
    },
    {
      value: "VI",
      label: (
        <div className="flex gap-[8px] items-center">
          <ReactCountryFlag countryCode="VN" />
          <span>VN. Vietnamese</span>
        </div>
      ),
    },
  ];

  return (
    <div className="changeLanguage float-right">
      <Tooltip title={translate[store.lang.value]["A11"]}>
        <Select
          defaultValue={store.lang.value}
          value={store.lang.value}
          onChange={(value) => {
            console.log(value);
            store.lang.handle(value);
          }}
          options={langItems}
        />
      </Tooltip>
    </div>
  );
};

export default Lang;
