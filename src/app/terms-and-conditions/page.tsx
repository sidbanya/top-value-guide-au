import { Breadcrumb } from "../components/bread-crumb";

export default function Page() {
  const breadcrumbItems = [
    { label: "Terms and Conditions", },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container h-500">Terms and Conditions</div>
    </>
  );
}
