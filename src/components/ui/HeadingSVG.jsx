export default function HeadingSVG({ darkReadable = false }) {
  return (
    <div>
      <svg
        className={`hidden sm:block sm:scale-125 xl:scale-[200%] transition-colors duration-300${
          darkReadable
            ? " text-accent-200 [html.theme-dark_&]:text-primary-300"
            : " text-accent-200"
        }`}
        width="20"
        height="20"
        viewBox="0 0 45 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20.2347 1.37894C21.1853 -0.459647 23.8147 -0.459647 24.7653 1.37894L30.8189 13.087C31.0615 13.5562 31.4437 13.9384 31.9131 14.181L43.621 20.2347C45.4597 21.1853 45.4597 23.8147 43.621 24.7653L31.9131 30.8189C31.4437 31.0615 31.0615 31.4437 30.8189 31.9131L24.7653 43.621C23.8147 45.4597 21.1853 45.4597 20.2347 43.621L14.181 31.9131C13.9384 31.4437 13.5562 31.0615 13.087 30.8189L1.37894 24.7653C-0.459647 23.8147 -0.459647 21.1853 1.37894 20.2347L13.087 14.181C13.5562 13.9384 13.9384 13.5562 14.181 13.087L20.2347 1.37894Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
