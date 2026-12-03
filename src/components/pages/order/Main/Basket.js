import { useContext } from "react";
import styled from "styled-components";
import OrderContext from "../../../../context/OrderContext";
import { theme } from "../../../../theme";
import { formatPrice } from "../../../../utils/maths";

export default function Basket() {
  const { basket } = useContext(OrderContext);
  const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <BasketStyled aria-label="Votre commande">
      <h2 className="basket-title">Votre commande</h2>
      {basket.length === 0 ? (
        <p className="empty-message">Votre panier est vide.</p>
      ) : (
        <ul className="basket-items">
          {basket.map(({ id, title, price, quantity }) => (
            <li key={id} className="basket-item">
              <span className="item-title">{`${quantity} x ${title}`}</span>
              <span className="item-price">{formatPrice(price * quantity)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="basket-total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </BasketStyled>
  );
}

const BasketStyled = styled.aside`
  background: ${theme.colors.white};
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px;
  box-shadow: -8px 0px 20px 0px rgb(0 0 0 / 20%);
  overflow-y: auto;

  .basket-title {
    font-family: "Amatic SC", cursive;
    font-size: ${theme.fonts.size.P4};
    font-weight: ${theme.fonts.weights.bold};
    color: ${theme.colors.dark};
  }

  .empty-message {
    color: ${theme.colors.dark};
  }

  .basket-items {
    display: flex;
    flex-direction: column;
    gap: 12px;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .basket-item {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: ${theme.colors.dark};

    .item-price {
      font-weight: ${theme.fonts.weights.medium};
      color: ${theme.colors.primary};
      white-space: nowrap;
    }
  }

  .basket-total {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid ${theme.colors.primary};
    font-weight: ${theme.fonts.weights.bold};
    color: ${theme.colors.dark};
  }
`;
