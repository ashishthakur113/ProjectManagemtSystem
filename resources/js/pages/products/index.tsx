import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { CirclePlusIcon, Eye, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Products',
        href: '/products',
    },
];

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    featured_image: string;
    created_at: string;
}

export default function Index({ ...props }: { products: Product[] }) {
    const { products } = props;

    const { flash } = usePage<{
        flash?: { success?: string; error?: string };
    }>().props;

    const flashMessage = flash?.success || flash?.error;

    const [showAlert, setShowAlert] = useState(
        flash?.success || flash?.error ? true : false
    );

    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => setShowAlert(false), 3000);

            return () => clearTimeout(timer);
        }
    }, [flashMessage]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Product Management" />

            <div className="flex h-full flex-1 flex-col gap-5 rounded-xl p-5">

                {/* Alert */}
                {showAlert && flashMessage && (
                    <Alert
                        variant={'default'}
                        className={`ml-auto max-w-md border-none text-white shadow-md ${
                            flash?.success
                                ? 'bg-green-700'
                                : flash?.error
                                  ? 'bg-red-700'
                                  : ''
                        }`}
                    >
                        <AlertDescription className="text-white">
                            {flash.success ? 'Success' : 'Error'} |{' '}
                            {flashMessage}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Product Management
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage your products, pricing, and inventory details.
                        </p>
                    </div>

                    <Link
                        className="flex rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-800"
                        as="button"
                        href={route('products.create')}
                    >
                       <CirclePlusIcon className='me-2'/>  Add Product
                    </Link>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border bg-white shadow-md">
                    <table className="w-full table-fixed">
                        <thead>
                            <tr className="bg-gray-700 text-white">
                                <th className="w-16 border p-4">#</th>

                                <th className="w-52 border p-4">
                                    Name
                                </th>

                                <th className="w-[420px] border p-4">
                                    Description
                                </th>

                                <th className="w-40 border p-4">
                                    Price (INR)
                                </th>

                                <th className="w-40 border p-4">
                                    Featured Image
                                </th>

                                <th className="w-36 border p-4">
                                    Created At
                                </th>

                                <th className="w-44 border p-4">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.length > 0 ? (
                                products.map((prod, index) => (
                                    <tr
                                        key={index}
                                        className="transition hover:bg-gray-50"
                                    >
                                        {/* Serial Number */}
                                        <td className="border px-4 py-4 text-center font-medium">
                                            {index + 1}
                                        </td>

                                        {/* Product Name */}
                                        <td className="border px-4 py-4 text-center font-semibold text-gray-800">
                                            {prod.name}
                                        </td>

                                        {/* Description */}
                                        <td className="border px-5 py-4">
                                            <p className="line-clamp-3 break-words text-center text-sm leading-6 text-gray-600">
                                                {prod.description}
                                            </p>
                                        </td>

                                        {/* Price */}
                                        <td className="border px-4 py-4 text-center font-medium text-gray-700">
                                            ₹ {prod.price}
                                        </td>

                                        {/* Image */}
                                        <td className="border px-4 py-4">
                                            {prod.featured_image && (
                                                <img
                                                    src={`/storage/${prod.featured_image}`}
                                                    alt={prod.name}
                                                    className="mx-auto h-16 w-16 rounded-md border object-cover shadow-sm"
                                                />
                                            )}
                                        </td>

                                        {/* Date */}
                                        <td className="border px-4 py-4 text-center text-sm text-gray-700">
                                            {prod.created_at}
                                        </td>

                                        {/* Actions */}
                                        <td className="border px-4 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                {/* View */}
                                                <Link
                                                    as="button"
                                                    className="rounded-lg bg-sky-600 p-2 text-white transition hover:bg-sky-700"
                                                    href={route(
                                                        'products.show',
                                                        prod.id
                                                    )}
                                                >
                                                    <Eye size={18} />
                                                </Link>

                                                {/* Edit */}
                                                <Link
                                                    as="button"
                                                    className="rounded-lg bg-green-600 p-2 text-white transition hover:bg-green-700"
                                                    href={route(
                                                        'products.edit',
                                                        prod.id
                                                    )}
                                                >
                                                    <Pencil size={18} />
                                                </Link>

                                                {/* Delete */}
                                                <Button
                                                    onClick={() => {
                                                        if (
                                                            confirm(
                                                                'Are you sure you want to delete this product?'
                                                            )
                                                        ) {
                                                            router.delete(
                                                                route(
                                                                    'products.destroy',
                                                                    prod.id
                                                                ),
                                                                {
                                                                    preserveScroll:
                                                                        true,
                                                                    onSuccess:
                                                                        () => {
                                                                            setShowAlert(
                                                                                true
                                                                            );
                                                                        },
                                                                }
                                                            );
                                                        }
                                                    }}
                                                    className="rounded-lg bg-red-600 p-2 text-white transition hover:bg-red-700"
                                                >
                                                    <Trash2 size={18} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-4 py-10 text-center text-lg font-semibold text-red-600"
                                    >
                                        No products found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}