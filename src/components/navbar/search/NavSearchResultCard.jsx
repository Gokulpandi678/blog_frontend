const NavSearchResultCard = ({ post }) => {

  const formattedDate = new Date(post.createdAt).toLocaleString();

  return (
    <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">

      <span className="font-semibold text-sm text-black">
        {post.title}
      </span>

      <span className="text-xs text-gray-600 mt-1 line-clamp-1">
        {post.summary}
      </span>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>{post.category}</span>
        <span>{formattedDate}</span>
      </div>

    </div>
  );
};

export default NavSearchResultCard;
