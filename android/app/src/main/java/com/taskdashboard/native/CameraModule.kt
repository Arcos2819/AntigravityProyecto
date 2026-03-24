package com.taskdashboard.`native`

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Environment
import android.provider.MediaStore
import android.widget.Toast
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import com.facebook.react.bridge.*
import java.io.File
import java.text.SimpleDateFormat
import java.util.*

class CameraModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext), ActivityEventListener {

    private var pickerPromise: Promise? = null
    private var currentPhotoPath: String? = null

    init {
        reactContext.addActivityEventListener(this)
    }

    override fun getName() = "CameraModule"

    @ReactMethod
    fun takePicture(promise: Promise) {
        val activity = reactContext.currentActivity
        
        if (activity == null) {
            // Intentar obtener la actividad de nuevo o reportar el error con más detalle
            android.util.Log.e("CameraModule", "Current activity is null")
            promise.reject("NO_ACTIVITY", "No se encontró una actividad activa. Asegúrate de que la app esté en primer plano.")
            return
        }

        pickerPromise = promise

        val permission = Manifest.permission.CAMERA
        if (ContextCompat.checkSelfPermission(reactContext, permission) != PackageManager.PERMISSION_GRANTED) {
            // No rechazamos inmediatamente, solicitamos el permiso. 
            // Nota: En una app real, deberíamos manejar el resultado en onRequestPermissionsResult
            ActivityCompat.requestPermissions(activity, arrayOf(permission), 100)
            promise.reject("PERMISSION_REQUIRED", "Se requiere permiso de cámara. Por favor, acéptalo e intenta de nuevo.")
            return
        }

        val takePictureIntent = Intent(MediaStore.ACTION_IMAGE_CAPTURE)
        val photoFile: File? = try {
            createImageFile()
        } catch (ex: Exception) {
            promise.reject("FILE_ERROR", "Could not create image file")
            null
        }

        photoFile?.also {
            val photoURI: Uri = FileProvider.getUriForFile(
                reactContext,
                "${reactContext.packageName}.fileprovider",
                it
            )
            takePictureIntent.putExtra(MediaStore.EXTRA_OUTPUT, photoURI)
            activity.startActivityForResult(takePictureIntent, 101)
        }
    }

    private fun createImageFile(): File {
        val timeStamp: String = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())
        val storageDir: File? = reactContext.getExternalFilesDir(Environment.DIRECTORY_PICTURES)
        return File.createTempFile(
            "task_photo_${timeStamp}_",
            ".jpg",
            storageDir
        ).apply {
            currentPhotoPath = absolutePath
        }
    }

    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == 101) {
            if (resultCode == Activity.RESULT_OK) {
                val map = Arguments.createMap()
                map.putString("uri", "file://$currentPhotoPath")
                pickerPromise?.resolve(map)
            } else if (resultCode == Activity.RESULT_CANCELED) {
                pickerPromise?.resolve(null)
            } else {
                pickerPromise?.reject("CAMERA_ERROR", "Error capturing photo")
            }
            pickerPromise = null
        }
    }

    override fun onNewIntent(intent: Intent) {}
}