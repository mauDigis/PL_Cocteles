using Microsoft.AspNetCore.Mvc;

namespace PL_Cocteles.Controllers
{
    public class CocketelesController : Controller
    {
        public IActionResult GetAll()
        {
            return View();
        }
    }
}
