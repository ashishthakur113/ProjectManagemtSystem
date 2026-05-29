<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ProductFormRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
           "name"           => 'required|string|max:255',
           "description"    => 'required|string|max:1000',
           "price"          => 'required|numeric|min:0',
           "featured_image" => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
        ];
    }

    public function messages():array {
        return [
            'name.required'  =>  'Please enter the product name',
            'name.string'    =>  'The Product name must be a string',
            'name.max'    =>  'The Product name may not be greater than 255 characters',
            'description.required'  =>  'Please enter the product description',
            'description.string'    =>  'The Product description must be a string',
            'description.max'    =>  'The Product description may not be greater than 1000 characters',
            'price.required'  =>  'Please enter the product price', 
            'price.numeric'    =>  'The Product price must be a number',
            'price.min'    =>  'The Product price must be at least 0',
            'featured_image.image' => 'The featured image must be an image file',
            'featured_image.mimes' => 'The featured image must be a file of type: jpg, png, jpeg, gif',
            'featured_image.max' => 'The featured image may not be greater than 5120 kilobytes',
        ];
    }
}
