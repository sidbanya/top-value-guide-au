import { Breadcrumb } from "../components/bread-crumb";

export default function Page() {
  const breadcrumbItems = [
    { label: "Frequently Asked Questions", },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container h-500">Frequently Asked Questions</div>
    </>
  );
}
