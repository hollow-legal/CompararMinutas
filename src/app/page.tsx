import UploadForm from "@/components/UploadForm";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Comparar Minutas</h1>
        <p className="text-gray-500 mt-2">
          Envie dois documentos para identificar as diferenças entre eles.
          Suporte para PDF, DOCX e TXT.
        </p>
      </div>
      <UploadForm />
    </div>
  );
}
