import { useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../context/ToastContext';
import { logger } from '../utils/logger';

export const useCustomerOrderSocket = (
  onStatusUpdate: (data: any) => void,
  orderIds: string[] = []
) => {
  const { on, off, joinRoom, leaveRoom } = useSocket();
  const { showToast } = useToast();
  const orderIdsKey = orderIds.join(',');

  useEffect(() => {
    const ids = orderIdsKey ? orderIdsKey.split(',').filter(Boolean) : [];
    ids.forEach((id) => joinRoom(id));
    return () => {
      ids.forEach((id) => leaveRoom(id));
    };
  }, [orderIdsKey, joinRoom, leaveRoom]);

  useEffect(() => {
    const handleStatusUpdate = (data: any) => {
      logger.business('ORDER_STATUS_UPDATE_RECEIVED', 'Customer order status updated via socket', data);
      showToast(`📦 Order #${data.orderNumber || 'Update'}: Status is now ${data.status}`, 'info', 5000);
      onStatusUpdate(data);
    };

    const handleNotification = (data: any) => {
      if (
        data?.type === 'order_status_update' ||
        data?.type === 'ORDER_READY' ||
        data?.type === 'ORDER_OUT_FOR_DELIVERY'
      ) {
        logger.business('ORDER_NOTIFICATION_RECEIVED', 'Customer order notification via socket', data);
        onStatusUpdate(data);
      }
    };

    on('order:status-update', handleStatusUpdate);
    on('notification', handleNotification);

    return () => {
      off('order:status-update', handleStatusUpdate);
      off('notification', handleNotification);
    };
  }, [on, off, showToast, onStatusUpdate]);
};
