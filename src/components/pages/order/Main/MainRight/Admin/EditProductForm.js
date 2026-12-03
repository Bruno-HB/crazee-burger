import { useContext, useState } from "react";
import styled from "styled-components";
import OrderContext from "../../../../../../context/OrderContext";
import ProductFields, {
  FieldStyled,
  ProductFormStyled,
  StatusStyled,
  SubmitButtonStyled,
  formLayout,
} from "./ProductFields";
import { toFormValues, toProductData, validateProduct } from "./productForm";

const ProductSelectStyled = styled.div`
  ${formLayout}
  padding-bottom: 0;
`;

function ProductEditor({ product, updateProduct }) {
  // state
  const [values, setValues] = useState(() => toFormValues(product));
  const [errors, setErrors] = useState({});
  const [isUpdated, setIsUpdated] = useState(false);

  // comportements
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setIsUpdated(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateProduct(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    updateProduct(product.id, toProductData(values));
    setIsUpdated(true);
  };

  // affichage
  return (
    <ProductFormStyled onSubmit={handleSubmit} noValidate>
      <ProductFields values={values} errors={errors} onChange={handleChange} />
      <SubmitButtonStyled type="submit">Enregistrer les modifications</SubmitButtonStyled>
      {isUpdated && <StatusStyled role="status">Produit modifié.</StatusStyled>}
    </ProductFormStyled>
  );
}

export default function EditProductForm() {
  // state
  const { menu, updateProduct } = useContext(OrderContext);
  const [selectedId, setSelectedId] = useState(() => String(menu[0]?.id ?? ""));
  const selectedProduct = menu.find(({ id }) => String(id) === selectedId);

  // comportements
  const handleSelect = (event) => {
    setSelectedId(event.target.value);
  };

  // affichage
  if (menu.length === 0) {
    return <StatusStyled role="status">Aucun produit à modifier.</StatusStyled>;
  }

  return (
    <>
      <ProductSelectStyled>
        <FieldStyled>
          <label htmlFor="edit-product-select">Produit à modifier</label>
          <select id="edit-product-select" value={selectedId} onChange={handleSelect}>
            {menu.map(({ id, title }) => (
              <option key={id} value={String(id)}>
                {title}
              </option>
            ))}
          </select>
        </FieldStyled>
      </ProductSelectStyled>
      {selectedProduct && (
        <ProductEditor key={selectedProduct.id} product={selectedProduct} updateProduct={updateProduct} />
      )}
    </>
  );
}
