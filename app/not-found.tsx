import Link from "next/link";

export default function NotFound() {
  return (
    <div className="frame pb-28 pt-[140px]">
      <div className="border-t border-green-900 pt-8">
        <p className="eyebrow">404</p>
        <h1 className="display-giant mt-10">
          Page not <span className="text-sage-700">found.</span>
        </h1>
        <Link href="/" className="btn btn-primary on-green mt-12">
          Back to home
        </Link>
      </div>
    </div>
  );
}
