import { useContext, useState } from "react";
import OrderContext from "../../../../../../context/OrderContext";
import ProductFields, { ProductFormStyled, StatusStyled, SubmitButtonStyled } from "./ProductFields";
import { toProductData, validateProduct } from "./productForm";

const INITIAL_VALUES = { title: "", price: "", imageSource: "" };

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
    const validationErrors = validateProduct(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    addProduct(toProductData(values));
    setValues(INITIAL_VALUES);
    setIsAdded(true);
  };

  // affichage
  return (
    <ProductFormStyled onSubmit={handleSubmit} noValidate>
      <ProductFields values={values} errors={errors} onChange={handleChange} />
      <SubmitButtonStyled type="submit">Ajouter au menu</SubmitButtonStyled>
      {isAdded && <StatusStyled role="status">Produit ajouté au menu.</StatusStyled>}
    </ProductFormStyled>
  );
}
