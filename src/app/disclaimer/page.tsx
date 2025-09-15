import { Breadcrumb } from "../components/bread-crumb";

export default function Page() {
  const breadcrumbItems = [
    { label: "Disclaimer", },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container h-500">Disclaimer</div>
    </>
  );
}
