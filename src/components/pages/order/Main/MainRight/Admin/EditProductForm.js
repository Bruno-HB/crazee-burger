import { useContext, useState } from "react";
import OrderContext from "../../../../../../context/OrderContext";
import ProductFields, { ProductFormStyled, StatusStyled, SubmitButtonStyled } from "./ProductFields";
import { toFormValues, toProductData, validateProduct } from "./productForm";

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
  const { menu, selectedProductId, updateProduct } = useContext(OrderContext);
  const selectedProduct = menu.find(({ id }) => id === selectedProductId);

  // affichage
  if (!selectedProduct) {
    return <StatusStyled role="status">Touchez un produit du menu pour le modifier.</StatusStyled>;
  }

  return <ProductEditor key={selectedProduct.id} product={selectedProduct} updateProduct={updateProduct} />;
}
