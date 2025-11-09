import { formatCurrency } from "../../utils/helpers";
import Button from '../../Ui/Button'

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  return (
    <li className="flex gap-4 py-3 ">
      <img src={imageUrl} alt={name} className={`h-24 ${soldOut ? "opacity-70 grayscale":""}`}/>
      <div className="flex  grow flex-col">
        <p className="font-medium">{name}</p>
        <p className="text-sm italic text-stone-500 capitalize">{ingredients.join(', ')}</p>
        <div className="mt-auto flex   items-center justify-between" >
          {!soldOut ? <p className="text-sm">{formatCurrency(unitPrice)}</p> 
          :<p className="text-sm uppercase font-medium  text-stone-500"> Sold out</p>}
          <Button type='small' className="capitalize text-sm">add to cart</Button>
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
