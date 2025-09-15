import { Breadcrumb } from "../components/bread-crumb";

export default function Page() {
  const breadcrumbItems = [
    { label: "Privacy Policy", },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container h-500">Privacy Policy</div>
    </>
  );
}
