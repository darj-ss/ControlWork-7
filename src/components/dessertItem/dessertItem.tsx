import './dessertItem.css';

interface Props {
    name: string;
    price: number;
    image: string;
    addOrder: () => void;
}
const DessertItem = (props: Props) => {
    const { name, price, image, addOrder } = props;
    return (
        <button className="dessert-item" onClick={ addOrder }>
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