import GoodsCard from './GoodsCard';

const goods = [
  {
    id: 1,
    name: 'Ноутбук',
    price: 32000,
    image: '/images/ноут.jpg',
  },
  {
    id: 2,
    name: 'Смартфон',
    price: 18000,
    image: '/images/тф.jpg',
  },
  {
    id: 3,
    name: 'Навушники',
    price: 2500,
    image: '/images/навушники.jpg',
  },
  {
    id: 4,
    name: 'Планшет',
    price: 14000,
    image: '/images/планшет.jpg',
  },
  {
    id: 5,
    name: 'Смартгодинник',
    price: 6500,
    image: '/images/годинник.jpg',
  },
  {
    id: 6,
    name: 'Клавіатура',
    price: 1900,
    image: '/images/клава.jpg',
  },
];

function GoodsGallery() {
  return (
    <section className="goods-gallery-section">
      <h2>Галерея товарів</h2>

      <div className="goods-gallery">
        {goods.map((good) => (
          <GoodsCard
            key={good.id}
            name={good.name}
            price={good.price}
            image={good.image}
          />
        ))}
      </div>
    </section>
  );
}

export default GoodsGallery;
