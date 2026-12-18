/**
 * Slim Top Announcement Bar
 * Displays subtle shipping threshold copy above the sticky navigation bar.
 */
export default function AnnouncementBar() {
  return (
    <div className="border-b border-hairline bg-ivory px-4 py-2 text-center">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        Free shipping on orders over ₱1,500
      </p>
    </div>
  );
}
