import { CardHeader } from '../ui/Card';

export default function ChartContainer({ title, subtitle, action, height = 300, children }) {
  return (
    <div className="bg-white rounded-xl border border-border-default shadow-sm p-6">
      {title && <CardHeader title={title} subtitle={subtitle} action={action} />}
      <div style={{ height }}>
        {children}
      </div>
    </div>
  );
}
