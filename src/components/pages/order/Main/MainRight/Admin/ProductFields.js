import styled, { css } from "styled-components";
import { theme } from "../../../../../../theme";
import { DEFAULT_IMAGE_SOURCE } from "./productForm";

export const formLayout = css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md};
  max-width: 420px;
`;

export default function ProductFields({ values, errors, onChange }) {
  return (
    <>
      <FieldStyled>
        <label htmlFor="product-title">Nom du produit</label>
        <input
          id="product-title"
          name="title"
          type="text"
          value={values.title}
          onChange={onChange}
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
          onChange={onChange}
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
          onChange={onChange}
        />
      </FieldStyled>
    </>
  );
}

export const ProductFormStyled = styled.form`
  ${formLayout}
`;

export const FieldStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xxs};
  label {
    font-size: ${theme.fonts.size.XS};
    font-weight: ${theme.fonts.weights.semiBold};
    color: ${theme.colors.dark};
  }
  input,
  select {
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
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const ErrorStyled = styled.p`
  font-size: ${theme.fonts.size.XS};
  color: ${theme.colors.redSecondary};
`;

export const SubmitButtonStyled = styled.button`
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

export const StatusStyled = styled.p`
  font-size: ${theme.fonts.size.XS};
  color: ${theme.colors.dark};
`;
