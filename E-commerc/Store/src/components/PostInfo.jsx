import { Link } from "react-router-dom";
function PostInfo({ userId, num, title }) {
  return (
    <>
      <div>
        <h2>Заголовок: {num}</h2>
        <h3>Коротокий текст: {title}</h3>
          <Link to={`/Posts/${userId}`} className="clear">
            Подробнее
          </Link>{" "}
      </div>
    </>
  );
}
export default PostInfo;
