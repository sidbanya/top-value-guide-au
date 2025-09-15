import { Breadcrumb } from "../components/bread-crumb";

export default function Page() {
  const breadcrumbItems = [
    { label: "About Us", },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container h-500">About</div>
    </>
  );
}
