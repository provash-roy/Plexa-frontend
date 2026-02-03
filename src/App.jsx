import React from "react";
import { Button } from "@/components/ui/button.jsx";

export default function App() {
  return (
    <div className="bg-slate-900 min-h-screen">
      <div className="bg-amber-600">Hello From App Component</div>
      <div className="place-content-center">
        <Button variant="secondary" size="small" className="bg-blue-500">
          Hello
        </Button>
      </div>
    </div>
  );
}
