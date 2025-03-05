import { Button } from "@/components/ui/button";
import React from "react";
import { useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();
  return (
    <div className="h-full my-auto flex flex-col items-center  justify-center">
      <div className="flex-col flex text-2xl font-bold gap-2">
        Looks like you're lost!
        <Button
          onClick={() => {
            navigate(-1);
          }}
          className=""
        >
          Go Back
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;
