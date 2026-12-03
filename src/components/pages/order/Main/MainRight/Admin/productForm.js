export const DEFAULT_IMAGE_SOURCE = "/images/burger3.png";

export const parsePrice = (rawPrice) => Number(rawPrice.trim().replace(",", "."));

export const validateProduct = ({ title, price }) => {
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

export const toFormValues = ({ title, price, imageSource }) => ({
  title,
  price: price.toFixed(2).replace(".", ","),
  imageSource,
});

export const toProductData = ({ title, price, imageSource }) => ({
  title: title.trim(),
  price: parsePrice(price),
  imageSource: imageSource.trim() || DEFAULT_IMAGE_SOURCE,
});
