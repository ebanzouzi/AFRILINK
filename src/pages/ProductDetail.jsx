import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return <div>Produit ID : {id}</div>;
}

export default ProductDetail;
