interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? <p className="clc-chip mb-4">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {description ? <p className="mt-3 text-gray600">{description}</p> : null}
    </div>
  );
}
