import React, { createContext, useState } from "react";

// khởi tạo Store
export const Store = createContext();

// cài đặt phạm vi của Store
const StoreBoundary = (props) => {
  const [lang, setLang] = useState("EN");
  const handleChangeLang = (lang = "EN") => {
    setLang(lang);
  };
  const contextValue = {
    lang: {
      value: lang,
      handle: handleChangeLang,
      age: 20,
    },
  };
  return (
    <Store.Provider value={contextValue}>
      {JSON.stringify(contextValue)}
      <div style={{ border: "10px solid red" }}>{props.children}</div>
    </Store.Provider>
  );
};

export default StoreBoundary;
