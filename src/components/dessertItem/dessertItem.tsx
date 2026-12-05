import './dessertItem.css';
import type { DessertProps } from '../../types.ts'

const DessertItem = (props: DessertProps) => {
    const { name, price, image } = props;
    return (
        <button className="dessert-item">
            <img className="dessert-img" src={ image } alt={ name }/>
            <div>
                <p className="dessert-name">{name}</p>
                <p className="dessert-price">
                    <span>Price: </span>
                    {price} KGS
                </p>
            </div>
        </button>
    )
};

export default DessertItem;