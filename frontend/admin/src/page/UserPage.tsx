import { User, UserColumnsDef } from "../components/Table/Item/Columns";
import DataTable from "../components/Table/Item/DataTable";

const MockUserData: User[] = [
  {
    id: 1,
    name: "Sơn",
    imageUrl:
      "https://scontent.fsgn19-1.fna.fbcdn.net/v/t39.30808-1/469141320_1763060944514717_6576850400698049919_n.jpg?stp=cp6_dst-jpg_s74x74_tt6&_nc_cat=110&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFLfnGzg9pO8MjTT13-nri-fs9Pgo2OD8V-z0-CjY4PxXeB5OlpBIkrpb8NZzUKCXbOv-m9jxm5wxKobm56IqIE&_nc_ohc=tA10UX4gIf4Q7kNvgEa1D93&_nc_oc=AdjtLmYrvaBn7TzEiydVTRAML9zqKlKxlwQynMZ4LaSmu7nwxWczWhXJKLpGoDbtFTw&_nc_zt=24&_nc_ht=scontent.fsgn19-1.fna&_nc_gid=AfBGV4-F9mW5FQrxPMBTK0R&oh=00_AYEvbFP4UYMtnSVwUATjM25FtERaZAO8xz2bKFfmU_1WnQ&oe=67D0CB19",
  },
  {
    id: 1,
    name: "Sơn",
    imageUrl:
      "https://scontent.fsgn19-1.fna.fbcdn.net/v/t39.30808-1/469141320_1763060944514717_6576850400698049919_n.jpg?stp=cp6_dst-jpg_s74x74_tt6&_nc_cat=110&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFLfnGzg9pO8MjTT13-nri-fs9Pgo2OD8V-z0-CjY4PxXeB5OlpBIkrpb8NZzUKCXbOv-m9jxm5wxKobm56IqIE&_nc_ohc=tA10UX4gIf4Q7kNvgEa1D93&_nc_oc=AdjtLmYrvaBn7TzEiydVTRAML9zqKlKxlwQynMZ4LaSmu7nwxWczWhXJKLpGoDbtFTw&_nc_zt=24&_nc_ht=scontent.fsgn19-1.fna&_nc_gid=AfBGV4-F9mW5FQrxPMBTK0R&oh=00_AYEvbFP4UYMtnSVwUATjM25FtERaZAO8xz2bKFfmU_1WnQ&oe=67D0CB19",
  },
  {
    id: 1,
    name: "Sơn",
    imageUrl:
      "https://scontent.fsgn19-1.fna.fbcdn.net/v/t39.30808-1/469141320_1763060944514717_6576850400698049919_n.jpg?stp=cp6_dst-jpg_s74x74_tt6&_nc_cat=110&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFLfnGzg9pO8MjTT13-nri-fs9Pgo2OD8V-z0-CjY4PxXeB5OlpBIkrpb8NZzUKCXbOv-m9jxm5wxKobm56IqIE&_nc_ohc=tA10UX4gIf4Q7kNvgEa1D93&_nc_oc=AdjtLmYrvaBn7TzEiydVTRAML9zqKlKxlwQynMZ4LaSmu7nwxWczWhXJKLpGoDbtFTw&_nc_zt=24&_nc_ht=scontent.fsgn19-1.fna&_nc_gid=AfBGV4-F9mW5FQrxPMBTK0R&oh=00_AYEvbFP4UYMtnSVwUATjM25FtERaZAO8xz2bKFfmU_1WnQ&oe=67D0CB19",
  },
];

const UserPage = () => {
  return (
    <div className="p-20 max-sm:p-5">
      <h1 className="m-2 font-bold text-2xl">User</h1>
      <DataTable data={MockUserData} columns={UserColumnsDef} />
    </div>
  );
};

export default UserPage;
