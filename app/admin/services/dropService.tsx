"use client";
import { useRouter } from "next/navigation";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { DropService } from "@/services/service";

const DropServiceButton = ({ serviceId }: { serviceId: number }) => {
  const router = useRouter();
  const handDelete = async () => {
    confirmAlert({
      title: "Confirm to delete",
      message: "Are you sure to delete this service?",
      buttons: [
        {
          label: "Yes",
          onClick: async () => {
            const result = await DropService(serviceId);
            if (result.status) {
              router.refresh();
            }
          },
        },
        {
          label: "No",
          onClick: () => {},
        },
      ],
    });
  };
  return (
    <button
      onClick={() => handDelete()}
      className="bg-red-500 text-white p-2 rounded hover:bg-red-600 mt-2"
    >
      Delete
    </button>
  );
};

export default DropServiceButton;
