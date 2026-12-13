
import Image from "next/image";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import { Card, CardBody, Typography } from "@/components/ui";

interface ProjectCardProps {
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  category: string;
  linkLabel?: string;
  downloadHref?: string;
  downloadLabel?: string;
}

export function ProjectCard({
  title,
  href,
  image,
  imageAlt,
  category,
  linkLabel = "Visit website",
  downloadHref,
  downloadLabel = "Download Performance Report",
}: ProjectCardProps) {
  return (
    <Card
      color="transparent"
      shadow={false}
      className="card-motion group h-full overflow-hidden rounded-2xl border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:border-gray-400"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 719px) 85vw, (max-width: 1139px) 45vw, (max-width: 1319px) 29vw, 413px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <CardBody className="flex h-full flex-col p-5">
        <Typography
          as="h3"
          variant="h5"
          color="blue-gray"
          className="mb-2 break-words"
        >
          {title}
        </Typography>

        <Typography className="mb-6 text-sm font-normal !text-gray-500">
          {category}
        </Typography>

      <div className="mt-auto flex flex-col items-start gap-3">
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`${linkLabel}: ${title} (opens in a new tab)`}
    className="inline-flex items-center gap-2 font-medium text-gray-900 transition-colors hover:text-gray-600"
  >
    {linkLabel}
    <ArrowTopRightOnSquareIcon
      aria-hidden="true"
      className="h-4 w-4"
    />
  </a>

  {downloadHref && (
    <a
      href={downloadHref}
      download
      aria-label={`${downloadLabel}: ${title} (PDF)`}
      className="inline-flex items-center gap-2 font-medium text-gray-900 transition-colors hover:text-gray-600"
    >
      {downloadLabel}
      <ArrowTopRightOnSquareIcon
        aria-hidden="true"
        className="h-4 w-4"
      />
    </a>
  )}
</div>
      </CardBody>
    </Card>
  );
}

export default ProjectCard;
