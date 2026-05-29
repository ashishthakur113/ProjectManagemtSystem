<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Product extends Model
{
  protected $fillable=[
    'name',
    'description',
    'price',
    'featured_image',
    'featured_image_original_name',
    'user_id'
  ];

  public function user(){
    return $this->belongsTo(User::class);
  }
}
