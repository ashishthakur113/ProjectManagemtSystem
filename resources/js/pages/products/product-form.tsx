import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextarea from '@/components/ui/custom-textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Textarea } from '@headlessui/react';
import { Head , Link, useForm} from '@inertiajs/react';
import { ArrowLeft, CirclePlusIcon, LoaderCircle } from 'lucide-react';



export default function ProductForm({...props}) {

    const {product , isView , isEdit}= props;

    const breadcrumbs: BreadcrumbItem[] = [
     {
         title: `${isView? 'Show': isEdit ? 'Update' :'Create'} Product`,
         href: route('products.create'),
     },
   ];

    const {data , setData , processing , post , put , errors , reset} = useForm({
        name : product?.name || '',
        description:product?.description || '',
        price:product?.price || '',
        featured_image: null as File | null,
    });

   
    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
         e.preventDefault();
         
         if(isEdit){
            put(route('products.update' , product.id),{
            onSuccess:()=> reset(),
         })
         }else{
            post(route('products.store'),{
            onSuccess:()=> reset(),
         })
         }
         console.log("Data ", data);
    }

    const handleFileUpload=(e: React.ChangeEvent<HTMLInputElement>)=>{
        if(e.target.files && e.target.files[0]){
            setData('featured_image', e.target.files[0]);
        }            
    }
    

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Product" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
             
               <div className='ml-auto'>
                  <Link className="flex bg-indigo-800 w-fit px-4 py-2 rounded-lg text-white text-md hover:opacity-90 cursor-pointer"
                      as='button' href={route('products.index')}>
                      <ArrowLeft className='me-2' />   Back To Products
                  </Link>
               </div>

                <Card>
                  <CardHeader>
                      <CardTitle>{isView? 'Show': isEdit ? 'Update' :'Create'} Product</CardTitle>     
                  </CardHeader>  

                  <CardContent>
                    <form  onSubmit={handleSubmit}
                    className='flex flex-col gap-4' autoComplete='off'>
                       <div className='grid gap-6'>

                        {/* Product Name */}
                         <div className="grid gap-2">
                           <Label htmlFor='name'>Product Name</Label>
                           <Input
                             disabled={isView || processing}
                             id='name'
                             name='name' 
                             value={data.name} 
                             onChange={(e)=>setData('name', e.target.value)}
                             type='text' placeholder='Product Name' autoFocus tabIndex={1}/>
                          <InputError message={errors.name}/>
                         </div>

                        {/* Product Description */}
                         <div className="grid gap-2">
                          
                           <Label htmlFor='description'>Description</Label>

                           <CustomTextarea id='description' disabled={isView || processing}  name='description' value={data.description} onChange={(e)=>setData('description', e.target.value)}
                            placeholder='Product Description' rows={4} tabIndex={2}/>
                          
                          <InputError message={errors.description}/>
                         
                         </div>

                        {/* Product Price */}
                         <div className="grid gap-2">
                           <Label htmlFor='price'>Price</Label>
                           <Input id='price' name='price' disabled={isView || processing} value={data.price} onChange={(e)=>setData('price', e.target.value)}
                            placeholder='Product Price' type='text'  tabIndex={3}/>
                        
                          <InputError message={errors.price}/>
                         
                         </div>

                        {/* Product Featured Image */}
                        { !isView && (
                            <div className="grid gap-2">
                              
                              <Label htmlFor='featured_image'>Featured Image</Label>

                              <Input
                                 onChange={handleFileUpload} 
                                 id='featured_image' 
                                 name='featured_image'  
                                 type='file' 
                                 tabIndex={4}/>

                              <InputError message={errors.featured_image}/>
                       
                            </div>
                        )}
                         
                       {isView || isEdit && (
                            <div className="grid gap-2">
                              <Label htmlFor='featured_image'>Current Featured Image</Label>
                              <img src={`/storage/${product.featured_image}`} alt="Featured Image" className='h-40 w-50 rounded-lg border' />
                            </div>
                        )}

                        
                        { !isView &&(
                          <Button type="submit" className="mt-4 w-fit cursor-pointer" tabIndex={4} >
                              {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                              {processing ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Product' : 'Create Product')}
                          </Button>
                        )
                    }
                       </div>
                    </form>

                  </CardContent>
                </Card>     
          
            </div>
        </AppLayout>
    );
}

