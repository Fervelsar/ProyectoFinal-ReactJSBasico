const TarjetaResumen = ({ titulo, valor }) => {
  return (
    <div className="border border-gray-300 bg-white p-4 rounded-md">
      <p className="text-sm text-gray-600">{titulo}</p>
      <h3 className="text-xl font-bold text-black">{valor}</h3>
    </div>
  );
};

export default TarjetaResumen;
