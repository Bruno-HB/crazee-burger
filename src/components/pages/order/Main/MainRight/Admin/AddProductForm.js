import { useContext, useState } from "react";
import styled from "styled-components";
import OrderContext from "../../../../../../context/OrderContext";
import { theme } from "../../../../../../theme";

const DEFAULT_IMAGE_SOURCE = "/images/burger3.png";
const INITIAL_VALUES = { title: "", price: "", imageSource: "" };

const parsePrice = (rawPrice) => Number(rawPrice.trim().replace(",", "."));

const validate = ({ title, price }) => {
  const errors = {};
  if (!title.trim()) {
    errors.title = "Le nom du produit est obligatoire.";
  }
  const priceValue = parsePrice(price);
  if (!price.trim() || Number.isNaN(priceValue) || priceValue <= 0) {
    errors.price = "Indiquez un prix supérieur à 0.";
  }
  return errors;
};

export default function AddProductForm() {
  // state
  const { addProduct } = useContext(OrderContext);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isAdded, setIsAdded] = useState(false);

  // comportements
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setIsAdded(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    addProduct({
      title: values.title.trim(),
      price: parsePrice(values.price),
      imageSource: values.imageSource.trim() || DEFAULT_IMAGE_SOURCE,
    });
    setValues(INITIAL_VALUES);
    setIsAdded(true);
  };

  // affichage
  return (
    <AddProductFormStyled onSubmit={handleSubmit} noValidate>
      <FieldStyled>
        <label htmlFor="product-title">Nom du produit</label>
        <input
          id="product-title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "product-title-error" : undefined}
        />
        {errors.title && <ErrorStyled id="product-title-error">{errors.title}</ErrorStyled>}
      </FieldStyled>

      <FieldStyled>
        <label htmlFor="product-price">Prix (en euros)</label>
        <input
          id="product-price"
          name="price"
          type="text"
          inputMode="decimal"
          placeholder="5,50"
          value={values.price}
          onChange={handleChange}
          aria-invalid={Boolean(errors.price)}
          aria-describedby={errors.price ? "product-price-error" : undefined}
        />
        {errors.price && <ErrorStyled id="product-price-error">{errors.price}</ErrorStyled>}
      </FieldStyled>

      <FieldStyled>
        <label htmlFor="product-image">Image (optionnel)</label>
        <input
          id="product-image"
          name="imageSource"
          type="text"
          placeholder={DEFAULT_IMAGE_SOURCE}
          value={values.imageSource}
          onChange={handleChange}
        />
      </FieldStyled>

      <SubmitButtonStyled type="submit">Ajouter au menu</SubmitButtonStyled>
      {isAdded && <StatusStyled role="status">Produit ajouté au menu.</StatusStyled>}
    </AddProductFormStyled>
  );
}

const AddProductFormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md};
  max-width: 420px;
`;

const FieldStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xxs};
  label {
    font-size: ${theme.fonts.size.XS};
    font-weight: ${theme.fonts.weights.semiBold};
    color: ${theme.colors.dark};
  }
  input {
    font-size: ${theme.fonts.size.P0};
    color: ${theme.colors.dark};
    background: ${theme.colors.white};
    border: 1px solid ${theme.colors.greyMedium};
    border-radius: ${theme.borderRadius.round};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
  }
  input[aria-invalid="true"] {
    border-color: ${theme.colors.redSecondary};
  }
  input:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

const ErrorStyled = styled.p`
  font-size: ${theme.fonts.size.XS};
  color: ${theme.colors.redSecondary};
`;

const SubmitButtonStyled = styled.button`
  align-self: flex-start;
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  font-size: ${theme.fonts.size.P0};
  font-weight: ${theme.fonts.weights.semiBold};
  color: ${theme.colors.dark};
  background: ${theme.colors.primary};
  border: none;
  border-radius: ${theme.borderRadius.round};
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${theme.colors.dark};
    outline-offset: 2px;
  }
`;

const StatusStyled = styled.p`
  font-size: ${theme.fonts.size.XS};
  color: ${theme.colors.dark};
`;
