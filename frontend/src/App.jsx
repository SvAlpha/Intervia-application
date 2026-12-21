import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import { AuthProvider } from "./features/auth/AuthContext.jsx";
import { InterviewContextProvider } from "./features/Interview/interview.context.jsx";
import InterviaHeader from "./Header.jsx";

function App() {
  return (
    <AuthProvider>
     <InterviewContextProvider>
      <InterviaHeader />
        <RouterProvider router={router} />
      </InterviewContextProvider>
    </AuthProvider>
  )
}

export default App
