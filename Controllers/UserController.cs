using KommunalOdemeSistemi.Data;
using Microsoft.AspNetCore.Mvc;

namespace KommunalOdemeSistemi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UserController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetUser()
        {
            return Ok(new string[] { });
        }

        [HttpPost]
        public IActionResult AddUser()
        {
            return Ok("User əlavə olundu");
        }
    }
}