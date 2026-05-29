import { Order } from './Order';

export function OrdersGrid({ OrdersPage }) {
  return (
    <div class='orders-grid'>
      {OrdersPage.map((order) => {
        return <Order order={order} />;
      })}
    </div>
  );
}
