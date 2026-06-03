import styles from "@/app/blog/blog.module.css";

type Props = {
  status: string;
};

export function DraftBanner({ status }: Props) {
  if (status !== "draft") return null;
  return (
    <div className={styles.draftBanner} role="status">
      Draft preview. Not indexed until status is <strong>ready</strong> in registry.json.
    </div>
  );
}
