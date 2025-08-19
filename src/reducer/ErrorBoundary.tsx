// // src/components/error-boundary.tsx
// import { useRouteError, isRouteErrorResponse } from "react-router-dom";

// export default function ErrorBoundary() {
//   const error = useRouteError();
//   let errorMessage = "An unexpected error occurred";

//   if (isRouteErrorResponse(error)) {
//     errorMessage = error.statusText;
//   } else if (error instanceof Error) {
//     errorMessage = error.message;
//   }

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4">
//       <h1 className="text-4xl font-bold mb-4">Oops!</h1>
//       <p className="text-xl mb-6">Sorry, an unexpected error has occurred.</p>
//       <p className="text-gray-400">
//         <i>{errorMessage}</i>
//       </p>
//       <a
//         href="/"
//         className="mt-8 px-6 py-3 bg-netflixRed rounded-md font-medium hover:bg-red-700 transition-colors"
//       >
//         Go to Home
//       </a>
//     </div>
//   );
// }