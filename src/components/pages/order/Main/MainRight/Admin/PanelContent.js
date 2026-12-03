import { useContext } from "react";
import styled from "styled-components";
import { theme } from "../../../../../../theme";
import OrderContext from "../../../../../../context/OrderContext";
import { tabsConfig } from "./tabsConfig";
import AddProductForm from "./AddProductForm";
import EditProductForm from "./EditProductForm";

export default function PanelContent() {
  //state
  const { currentTabSelected } = useContext(OrderContext);
  //comportement
  const tabs = tabsConfig;
  const tabSelected = tabs.find((tab) => currentTabSelected === tab.index);
  //affichage
  return (
    <PanelContentStyled>
      {tabSelected.index === "add" && <AddProductForm />}
      {tabSelected.index === "edit" && <EditProductForm />}
    </PanelContentStyled>
  );
}

const PanelContentStyled = styled.div`
  min-height: 250px;
  background-color: ${theme.colors.white};
  border: 1px solid ${theme.colors.greyLight};
  box-shadow: ${theme.shadows.subtle};
  p {
    padding: 0 20px;
  }
`;
