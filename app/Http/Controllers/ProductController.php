<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Requests\ProductFormRequest;
use Inertia\Inertia;
use Exception;


class ProductController extends Controller
{
    
    public function index()
    {
       $products = Product::where('user_id' , auth()->id())
           ->latest()
           ->get()
           ->map(fn($prod) => [
               'id' => $prod->id,
               'name' => $prod->name,
               'description' => $prod->description,
               'price' => $prod->price,
               'featured_image' => $prod->featured_image,
               'featured_image_original_name' => $prod->featured_image_original_name,
               'created_at' => $prod->created_at->format('d M Y'),
           ]);
   
       return Inertia::render('products/index', [
           'products' => $products,
       ]);
    }

    public function create()
    {
       return Inertia::render('products/product-form');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductFormRequest $request)
    {
        try{
            $featuredImage=null;

        if($request->file('featured_image')){
            $featuredImage= $request->file('featured_image');
            $featuredImageOriginalName =  $featuredImage->getClientOriginalName();
            $featuredImage = $featuredImage->store('products','public');
        }

        $product = Product::create([
          'name'=>$request->name,
          'description'=>$request->description,
          'price'=>$request->price,
          'featured_image'=>$featuredImage,
          'featured_image_original_name'=>$featuredImageOriginalName,
          'user_id'=>auth()->id(),
        ]);

        if($product){
            return redirect()->route('products.index')->with('success','Product created Successfully');
        }else{
            return redirect()->back()->with('error','Unable to create Product');

        }
      }
      catch(Exception $e){
            Log::error('Product creation Failed:'.$e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {

       if($product->user_id !== auth()->id()){
          abort(403);
       }

       return Inertia::render('products/product-form',[
        'product'=>$product,
        'isView'=>true,
       ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
      if ($product->user_id !== auth()->id()) {
           abort(403);
       }

       return Inertia::render('products/product-form',[
        'product'=>$product,
        'isEdit'=>true,
       ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        if ($product->user_id !== auth()->id()) {
            abort(403);
        }

       try {
         if($product){
          $product->name =  $request->name;
          $product->description =  $request->description;
          $product->price =  $request->price;

         if($request->file('featured_image')){
           $featuredImage= $request->file('featured_image');
           $featuredImageOriginalName =  $featuredImage->getClientOriginalName();
           $featuredImage = $featuredImage->store('products','public');
           $product->featured_image = $featuredImage;
           $product->featured_image_original_name= $featuredImageOriginalName;
        }
            $product->save();
             
            return redirect()->route('products.index')->with('success','Product updated Successfully');
        }
        return redirect()->back()->with('error','Unable to Update Product'); 
       
       } catch(Exception $e){
            Log::error('Product Updation Failed:'.$e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        if ($product->user_id !== auth()->id()) {
            abort(403);
        }

        try {
             if($product){
            $product->delete();

            return redirect()->back()->with('success' , 'Product deleted Successfully');
        }
        return redirect()->back()->with('error' , 'Unable to Delete Product');
        }
        catch(Exception $e){
            Log::error('Product Deletion Failed:'.$e->getMessage());
        }
       
    }
}
