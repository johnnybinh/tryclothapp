import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const Homepage = () => {
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Home</h1>
      <div className="m-2 mt-4  grid max-md:grid-cols-1 grid-flow-rows grid-cols-3  gap-2">
        <Card className="w-full ">
          <CardHeader>
            <CardTitle>Latest Sell</CardTitle>
          </CardHeader>
          <CardContent>
            {" "}
            <Skeleton className="m-2 h-24"></Skeleton>
          </CardContent>
        </Card>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <Skeleton className="m-2 h-24"></Skeleton>
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>User Count</CardTitle>
          </CardHeader>
          <CardContent className="my-auto">
            <center>
              <CardTitle className="text-3xl">0</CardTitle>
            </center>
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
      </div>
      <div id="Chart" className=""></div>
    </div>
  );
};

export default Homepage;
