import { GetService } from "@/services/service";
import Link from "next/link";
import FormAddService from "./formAdd";
import DropServiceButton from "./dropService";

const ServicePage = async () => {
  const { data } = await GetService();

  console.log(data);
  return (
    <div className=" p-6">
      <h1 className="text-2xl font-bold mb-4"> Admin services</h1>
      <p className="mb-4"> Manage your service</p>
      <FormAddService label="Tambah" className=" bg-blue-500" />
      <div className=" grid grid-cols-5 gap-4 mt-4">
        {data &&
          data.map((Service) => (
            <div key={Service.id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">{Service.name}</h2>{" "}
              <p>Min Usage:{Service.min_usage}</p>
              <p>Max Usage: {Service.max_usage}</p>
              <p>Price: {Service.price}</p>
              <div className="flex flex-col gap-2 items-center">
                {" "}
                <FormAddService
                  id={Service.id}
                  formData={Service}
                  label="Edit"
                  className="bg-yellow-300 text-white p-2 rounded hover:bg-amber-400 mt-2"
                />
                <DropServiceButton serviceId={Service.id} />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ServicePage;
