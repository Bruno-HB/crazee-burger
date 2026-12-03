import { createContext } from "react";

export default createContext({
  isModeAdmin: false,
  setisModeAdmin: () => {},

  isCollapsed: false,
  setIsCollapsed: () => {},

  currentTabSelected: "",
  setCurrentTabSelected: () => {},

  menu: [],
  addProduct: () => {},
  updateProduct: () => {},
  selectedProductId: null,
  selectProduct: () => {},

  basket: [],
  addToBasket: () => {},
});
