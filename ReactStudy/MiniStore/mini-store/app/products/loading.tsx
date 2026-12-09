export default function Loading() {
  return (
    <main>
      <h1>Список товаров</h1>

      {Array.from({ length: 3 }).map((_, index) => (
<div
  key={index}
  style={{
    width: "1100px",
    padding: "20px",
    borderRadius: "10px",
    background: "#eeeeee",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  }}
>
  {/* Заглушка для изображения */}
  <div
    style={{
      width: "100%",
      height: "200px",
      background: "#cccccc",
      borderRadius: "8px",
      marginBottom: "16px",
    }}
  />

  {/* Заглушка для названия товара */}
  <div
    style={{
      width: "85%",
      height: "20px",
      background: "#dddddd",
      borderRadius: "6px",
      marginBottom: "10px",
    }}
  />

  {/* Заглушка для цены */}
  <div
    style={{
      width: "40%",
      height: "24px",
      background: "#cccccc",
      borderRadius: "6px",
      marginBottom: "16px",
    }}
  />

  {/* Заглушка для кнопки */}
  <div
    style={{
      width: "100%",
      height: "40px",
      background: "#dddddd",
      borderRadius: "8px",
    }}
  />
</div>
      ))}
    </main>
  );
}