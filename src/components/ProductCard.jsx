function ProductCard({product}) {

    return (
        <div className="border rounded-lg p-1 shadow bg-white">
            <img
                src={product.image}
                alt={product.title}
                className="h-40 mx-auto object-contain"
            />
            <h3 className="font-semibold mt-3 text-sm">{product.category}</h3>
            <p className="text-green-600 font-bold mt-2">${product.price.toFixed(2)}</p>
        </div>
    )
}
export default ProductCard;