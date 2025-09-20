'use client';

import { useState } from 'react';
import { productionOrders as initialOrders } from '@/lib/planning-data';
import type { ProductionOrder } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Send, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const statusVariants: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | 'warning' } = {
  Planned: 'secondary',
  'In Progress': 'default',
  Completed: 'outline',
  Cancelled: 'destructive',
};

const statusColors = {
  Planned: 'bg-gray-500',
  'In Progress': 'bg-blue-500',
  Completed: 'bg-green-500',
  Cancelled: 'bg-red-500',
}

export default function ProductionPlanningPage() {
  const [orders, setOrders] = useState<ProductionOrder[]>(initialOrders);
  const { toast } = useToast();

  const handleDispatch = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {...o, status: 'In Progress'} : o));
    toast({
        title: 'Order Dispatched',
        description: `Production order ${orderId} has been sent to the floor.`,
    });
  };

  const handleCancel = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {...o, status: 'Cancelled'} : o));
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Production Planning</h1>
          <p className="text-muted-foreground">
            Create, schedule, and dispatch production orders.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Order
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Production Schedule</CardTitle>
          <CardDescription>
            Overview of all upcoming and active production orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.assemblyName}</TableCell>
                  <TableCell className="text-right">{order.quantity}</TableCell>
                  <TableCell>{format(order.dueDate, 'PPP')}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[order.status]}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {order.status === 'Planned' && (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button size="sm">
                                    <Send className="mr-2 h-4 w-4" />
                                    Dispatch
                                </Button>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Dispatch Production Order?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This will send the order to the production floor and change its status to "In Progress". Are you sure?
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDispatch(order.id)}>Dispatch</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                        </AlertDialog>
                    )}
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 ml-2">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Order</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {order.status !== 'Cancelled' && order.status !== 'Completed' && (
                           <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-destructive focus:text-destructive">
                                    Cancel Order
                                </div>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Cancel Production Order?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently cancel the production order.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Back</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleCancel(order.id)}>Cancel Order</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
